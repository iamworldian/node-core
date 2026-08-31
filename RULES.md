# Rules for this repo

1. **No runtime dependencies.** `dependencies` stays empty for the entire course.
   `typescript` and `@types/node` are devDependencies and never imported at runtime.
2. **No copy-paste from lecture videos into `src/`.** Watch, close the video,
   write from memory. If you can't, you didn't understand it — rewatch.
3. **Every exercise ships with a way to prove it works,** without a test framework.
   A `verify.ts` that exits non-zero on failure is enough.
4. **If it works and you can't explain why, it isn't done.**
5. `scratch/` is for throwaway experiments. It is gitignored and excluded from
   typecheck. Nothing graded lives there.
6. `fixtures/` holds generated test data (big files, sample binaries). Gitignored.
   Anything in here must be regenerable by a script in `src/`.

## Running things

    node src/<section>/<file>.ts     # Node strips types, does NOT check them
    npm run check:watch              # separate terminal, keep it open

Node does not typecheck. Ever. Those are two different tools doing two
different jobs, and forgetting that is how type errors reach production.
