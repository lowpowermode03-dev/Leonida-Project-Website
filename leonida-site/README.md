# Leonida

**Independent compatibility architecture and Vulkan renderer research.**

Leonida is a community engineering project exploring a modular, lawful approach to compatibility research and graphics-renderer development for Xbox Series-class systems. It is not an official Rockstar Games, Take-Two Interactive, or Microsoft project.

> **Important status note:** This repository's documentation describes a proposed architecture. It does not establish that GTA VI runs, that Xbox Series hardware is supported, or that a Vulkan backend is implemented. Do not present plans, mocks, or synthetic tests as game compatibility.

## Project goals

- Define clear boundaries between host adapters, compatibility services, and renderer backends.
- Research explicit graphics resource, queue, memory, and synchronization models.
- Integrate only documented, authorized upstream tools and libraries.
- Validate independent components with synthetic workloads.
- Keep builds reproducible and project artifacts free of proprietary game content.

## Documentation

| Document | Description |
|---|---|
| [Architecture](docs/architecture.html) | Layer boundaries, data flow, and candidate upstream integrations |
| [Vulkan renderer](docs/renderer.html) | Device, queue, memory, pipeline, and synchronization design |
| [Build process](docs/build.html) | Host toolchain and reproducible build guidance |
| [Safety boundaries](docs/safety.html) | Allowed material, prohibited activity, and disclosure rules |
| [Testing](docs/testing.html) | Unit, integration, GPU, and performance validation |
| [Contributing](docs/contributing.html) | Branch, commit, review, and release workflow |

The static documentation website can be opened directly at `index.html`. It uses no analytics, tracking scripts, remote fonts, or third-party runtime dependencies.

## Proposed architecture

```text
Authorized caller / synthetic workload
              |
              v
       Compatibility API
              |
              v
   Resource + scheduling model
              |
              v
       Renderer interface
              |
              v
     Vulkan backend (planned)
              |
              v
 Authorized host adapter
```

Each layer must document ownership, lifetime, threading, error handling, and versioning. Platform-specific functionality must remain behind a narrow adapter.

## Candidate upstream integrations

These are possible development dependencies, not integrations with GTA VI:

- [Vulkan-Headers](https://github.com/KhronosGroup/Vulkan-Headers) and [Vulkan-Loader](https://github.com/KhronosGroup/Vulkan-Loader)
- [SPIRV-Tools](https://github.com/KhronosGroup/SPIRV-Tools)
- [RenderDoc](https://github.com/baldurk/renderdoc)
- [GoogleTest](https://github.com/google/googletest) or [Catch2](https://github.com/catchorg/Catch2)
- [SDL](https://github.com/libsdl-org/SDL), where appropriate

Review licenses, supported platforms, and maintenance status before adding a dependency. Preserve all required notices.

## Build

The repository may use CMake for host-side C++ components. The following is a proposed workflow and requires a corresponding `CMakeLists.txt` and source tree to be present:

```sh
cmake -S . -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build --parallel
ctest --test-dir build --output-on-failure
```

Suggested baseline: CMake 3.25+, C++20 compiler, Git 2.40+, and a Vulkan SDK for host renderer development. Pin exact toolchain versions in CI. See [Build process](docs/build.html).

## Testing

Tests should use original synthetic fixtures and mock platform adapters. Run static checks, unit tests, and mock-backed integration tests on every change. GPU tests must record device, driver, API version, and validation-layer state. Hardware-unavailable tests must be reported as skipped, not passed.

## Safety and legal boundaries

Do not upload, mirror, extract, distribute, or request:

- GTA VI binaries, game files, assets, maps, audio, scripts, or other proprietary content.
- Leaked or private source code, private SDKs, credentials, signing material, or keys.
- DRM, secure-boot, authentication, or platform access-control bypasses.
- Exploit instructions or unauthorized console modification tooling.

Use only original code, self-created synthetic fixtures, and documented interfaces under their applicable terms. Do not claim official affiliation or verified game compatibility without evidence and authorization. Full policy: [Safety boundaries](docs/safety.html).

## Contributing

1. Search existing issues before starting.
2. Open an issue for substantial interface or architecture changes.
3. Create a focused branch.
4. Add tests and update documentation.
5. Run `git diff --check` and the relevant test suite.
6. Open a pull request with scope, rationale, test evidence, and platform assumptions.

See [Contribution workflow](docs/contributing.html).

## Status vocabulary

- **Implemented:** present in the repository and covered by tests.
- **Experimental:** code exists but interfaces or behavior may change.
- **Planned:** not yet implemented.
- **Blocked:** an external dependency or authorization is missing.

A synthetic renderer test is not evidence of GTA VI compatibility.

## License

Add the project's chosen license and third-party notices before distributing source or binaries. Do not assume that upstream licenses permit relicensing or redistribution.
