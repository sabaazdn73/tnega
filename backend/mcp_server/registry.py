"""What is behind the tools, and how a dataset is added.

A dataset is a descriptor, not a tool. The tools read this registry, so adding
a body of measurement means adding a Dataset here: no new tool, no schema
change, and no edit to a client that cached the tool list.

THE ONE REQUIRED FIELD
----------------------
`coverage`. A dataset that cannot say what its numbers were computed over
cannot be registered.

WHERE THE FUNCTIONS COME FROM
-----------------------------
core/ only. This module and te_datasets.py call service functions; they hold
no thresholds and no second opinion about what a figure means.

THE DATASETS
------------
tokenized_equities   what a tokenized stock or ETF costs to buy, per issuer's
                     version on each chain (te_datasets.build_te)
baskets.curated      fixed example baskets of tokenized stocks, priced from the
                     same stored costs (te_datasets.build_baskets)
"""

from __future__ import annotations

import inspect
from dataclasses import dataclass, field
from typing import Any, Callable


def _no_caveats() -> list[str]:
    return []


@dataclass(frozen=True)
class Dataset:
    id: str
    title: str
    # One line, read by a model choosing a dataset. Says what is measured, not
    # what the dataset is called.
    measures: str
    # The identifiers this dataset accepts for tnega_get.
    keys: list[str]
    coverage: Callable[..., Any]
    get: Callable[..., Any] | None = None
    list: Callable[..., Any] | None = None
    summary: Callable[..., Any] | None = None
    series: Callable[..., Any] | None = None
    # Carried into every response from this dataset, whatever the tool. This is
    # where a denominator that differs from the obvious one gets said out loud.
    #
    # default_factory is _no_caveats and not `list`, because inside this class
    # body `list` is the field above, whose default is None: the factory was
    # None, and a Dataset registered without caveats raised TypeError on
    # construction.
    caveats: list[str] = field(default_factory=_no_caveats)
    # Filters this dataset needs before it can answer, as an example a caller
    # can copy. A dataset that cannot page without a filter should say so in
    # the catalogue, so a model learns it there rather than from an empty
    # result.
    # It is also what the self-check calls each dataset with, so a dataset that
    # needs a filter is exercised rather than skipped.
    example_filters: dict | None = None
    # Set when a dataset is on its way out: a date and a replacement id. The
    # catalogue keeps showing it and every response carries it, because a
    # caller that stops working should have been told first.
    deprecated: str | None = None
    # WHEN THE DATA WAS MEASURED, which is what as_of carries in every
    # response. Given a coverage block, returns the time the data behind it
    # was measured: a collector's last poll, an indexer's last run, a series'
    # last bucket. tnega_series applies it to the series' own coverage, so a
    # dataset with a series reads whichever of its keys that block carries.
    # None, or a function returning None, means as_of is null and the dataset
    # says why in its caveats. The call time never stands in for it: that is
    # served_at.
    as_of: Callable[[dict], Any] | None = None
    # The same, for one record, where a record has its own measurement time
    # that differs from the dataset's. When set, tnega_get uses it and only
    # it: an address that left the collector's rotation days ago must not
    # borrow the collector's last poll as its own.
    record_as_of: Callable[[Any], Any] | None = None

    def verbs(self) -> list[str]:
        return [v for v in ("get", "list", "summary", "series")
                if getattr(self, v) is not None]


async def call(fn: Callable[..., Any], *args, **kwargs):
    """Service functions are a mix of sync and async. Callers should not care."""
    out = fn(*args, **kwargs)
    if inspect.isawaitable(out):
        return await out
    return out


def iso_utc(v: Any) -> str | None:
    """A measurement time as ISO 8601 UTC, whatever the store kept it as.

    The stores disagree: some write epoch seconds as floats or ints, some
    datetimes, some an ISO string already. A reader comparing two as_of values
    should not have to know which store each came from.
    """
    import datetime as dt
    if v is None or v == "" or isinstance(v, bool):
        return None
    if isinstance(v, (int, float)):
        # Zero and negatives are an unset timestamp, not 1970. server.py's
        # cache starts at fetched_at 0, and a store default can be 0 too.
        if v <= 0:
            return None
        return dt.datetime.fromtimestamp(float(v), dt.UTC).isoformat(timespec="seconds")
    if isinstance(v, dt.datetime):
        if v.tzinfo is None:
            v = v.replace(tzinfo=dt.UTC)
        return v.astimezone(dt.UTC).isoformat(timespec="seconds")
    if isinstance(v, str):
        try:
            parsed = dt.datetime.fromisoformat(v.replace("Z", "+00:00"))
        except ValueError:
            # Not a time. Passing it through would put a value in as_of that
            # a reader cannot compare with any other as_of.
            return None
        return iso_utc(parsed)
    return None


def build() -> dict[str, Dataset]:
    """The registry, wired to the service layer."""
    from mcp_server.te_datasets import build_baskets, build_te

    out: dict[str, Dataset] = {}
    for d in build_te() + build_baskets():
        if d.coverage is None:
            raise ValueError(f"{d.id} has no coverage function")
        out[d.id] = d
    return out
