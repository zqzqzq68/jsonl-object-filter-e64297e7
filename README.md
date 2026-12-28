# JSONL Object Filter

![make.fun bounty](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7.svg)
![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/zqzqzq68/jsonl-object-filter-e64297e7/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/zqzqzq68/jsonl-object-filter-e64297e7/reward.svg)

A Node 22 program built for the make.fun bounty
[First to pass: JSONL object filter in Node 22](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7).

`main.ts` reads the single `<id>.in` file in `/input`, keeps every
line that is exactly one JSON object, and writes those lines byte
for byte, each followed by a line feed, to `/output/<id>.out`.
Arrays, scalars, malformed JSON and blank lines are dropped. The
output file is always written, even when it is empty.

Run it the way the grader does:

```sh
node main.ts
```

Standard library only, no network, deterministic.
