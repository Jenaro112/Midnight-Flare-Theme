# Changelog

## Unreleased
- TypeScript/JavaScript: local `const` variables are neutral, like Python variables; file-level constants stay orange.
- TypeScript/JavaScript: built-in methods (`.map()`, `.filter()`, `.log()`) use the same green as any other method.
- TypeScript: type punctuation (`:`, `?`, `|`) is gray instead of operator blue.
- CSS: units (`px`, `rem`, `ms`) are upright; only keywords are italic.
- Java, C, C++, C#, Go and PHP: types such as `int` and `string` are gold and upright, as in Python and TypeScript.

## 0.3.0
- Clear hierarchy: syntax colors 20–35% less saturated, same hues; variables neutral.
- Keywords are the only italic; comments and Better Comments tags upright.
- Editor is the lightest surface; sidebar and chrome step down.
- Hot pink reserved for cursor, active tab and badges; explorer selection without outline.
- Muted bracket-pair colors, sticky scroll with its own background and shadow.
- `activityBarTop.*` colors for the activity bar on top; modified-tab borders.
- Better Comments tags in three levels: urgent, pending, informative.

## 0.2.0
- Fix: function calls no longer paint their arguments green (Python).
- Braces/brackets back to neutral; bracket-pair colors defined.
- Semantic highlighting enabled with matching semantic token colors.
- Distinct colors for properties, parameters (italic) and `this`/`self`.
- Comment contrast raised (#6C6C86 → #7A7A96).
- Full UI coverage: selection, find, gutter, diff, widgets, inputs, buttons, panel, terminal ANSI, Error Lens.
- Better Comments Next tags redesigned with tinted backgrounds so they never collide with syntax colors.

## 0.0.1
- Initial release.
