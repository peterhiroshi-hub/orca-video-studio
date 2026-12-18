# Third-Party Notices

Orca Video Studio (`IcestoneTech/video-studio-core`) incorporates the following third-party director skills under the MIT License. See also [THIRD_PARTY_LICENSES.md](./THIRD_PARTY_LICENSES.md) for runtime library and shader attributions.

---

## `kangarooking/director-skills` (6 Curated Director Skills — MIT License)

- **Upstream Repository**: https://github.com/kangarooking/director-skills
- **Pinned Commit SHA**: `301e6e72199f28b8ea82cd48ff06ab9ae49d0ee5`
- **License**: MIT License

### Original MIT License & Copyright Notice

```text
MIT License

Copyright (c) 2026 kangarooking

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### Included Skills (6 Built-In) & Surgical Adaptations

| Skill Directory | Included Assets | Surgical Adaptations |
| :--- | :--- | :--- |
| `skills/seedance-motion-studio/` | `SKILL.md`, `manifest.json`, `modules/`, `references/`, `templates/`, `examples/` | Stripped upstream process docs (`CHANGELOG.md`, `IMPORT-NOTES.md`, `INSTALL.md`, `PHASE-2-SUMMARY.md`, `tests/phase3-review.md`, and empty/dev `tests/`). Added a compatibility note after frontmatter aligning with Orca Video Studio open dynamic model routing and the Agent native-capability-first principle. |
| `skills/cinematic-asset-prompts/` | `SKILL.md`, `references/` | Included verbatim from pinned commit. |
| `skills/action-fight-prompt/` | `SKILL.md`, `references/` | Replaced upstream `miora` / `miora-video-studio` channel wording with generic open video model engine and Orca Video Studio native-capability-first / dynamic routing wording (zero `miora` / `mcp__miora__*` / `workbuddy` references). |
| `skills/emotion-performance-director/` | `SKILL.md` | Included verbatim from pinned commit. |
| `skills/travel-skill/` | `SKILL.md`, `references/`, `assets/templates/`, `scripts/` | Omitted upstream `agents/` wrapper; audited and verified all 4 Python scripts under `scripts/` (`build_generation_packet.py`, `lint_prompt.py`, `lint_shot_manifest.py`, `validate_timeline.py`) for pure offline execution with zero secrets and zero network calls. |
| `skills/travel-photo-to-video/` | `SKILL.md` | Included verbatim from pinned commit. |

### Explicitly Excluded Skill (`miora-video-studio`)

- **Excluded Directory**: `miora-video-studio`
- **Exclusion Rationale**: Upstream `miora-video-studio` hardcodes private WorkBuddy/Miora MCP tools (`mcp__miora__*`) and local state paths (`~/.workbuddy/miora-jobs/`). Shipping it inside Orca Video Studio would trigger hallucinated tool calls and invalid local filesystem assumptions.
