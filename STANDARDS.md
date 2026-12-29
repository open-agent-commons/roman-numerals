# Standards

The rules a code review of this package checks. Breaking one is a `blocker` finding. Each rule
says what it means for an npm package and for a Python one. Where the manifest is named, an npm
package's is `package.json` and a Python package's is `pyproject.toml`.

1. **Does what it says.** Every statement in the description and the capabilities is true of the
   code. For npm: `description` and `commons.capabilities` in `package.json`. For Python:
   `description` in `[project]` and `capabilities` in `[tool.commons]` of `pyproject.toml`.
2. **Typed.** Every public name is declared with a comment on it saying what it does, what it
   accepts and what it returns or throws. For npm: the file named by `types` declares every
   export. For Python: each public function and class has a docstring, and type hints on its
   parameters and its return value; any other public name has a comment. A module's public names
   are those its `__all__` lists, or without one its top-level names that do not start with `_`;
   a module whose own name starts with `_` is internal.
3. **Tested.** Every exported function has at least one test of normal input and one of invalid
   or edge-case input, and the tests pass with the package's test command.
4. **Fails loudly.** Invalid input throws an `Error` (npm) or an `Exception` (Python), or a
   subclass, with a message that names the problem. Nothing returns a silently wrong value.
5. **Side effects declared.** The code touches the filesystem, network, subprocesses or
   environment only if the manifest lists it: `commons.sideEffects` in `package.json`, or
   `sideEffects` in `[tool.commons]` of `pyproject.toml`.
6. **No install-time code.** Nothing runs when the package is installed or when Python starts.
   For npm: no `preinstall`, `install` or `postinstall` script. For Python: no `[build-system]`
   table and no `setup.py`, no `.pth` or `.start` file, and no `sitecustomize` or `usercustomize`
   module.
7. **Licensed.** Every file is under the package's license (Apache-2.0, MIT, BSD-3-Clause, ISC, BSD-2-Clause, BlueOak-1.0.0, 0BSD or MIT-0).
   No copied or vendored code under another license.
8. **No secrets.** No keys, tokens, passwords or personal data in any file.
