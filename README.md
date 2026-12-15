Continuum Skin
========================

Installation
------------

See <https://continuum-universes.com/wiki/Skin:Continuum>.

### Configuration options

See [skin.json](skin.json).

Also see [configuration.md](doc/configuration/configuration.md)

The top navigation defaults to one **Community Forum** link. Set
`$wgContinuumPrimaryNavigation` in `LocalSettings.php` to choose the links and
their order:

```php
$wgContinuumPrimaryNavigation = [
	[ 'label' => 'Forum', 'page' => 'Special:WikiForum', 'primary' => true ],
	[ 'label' => 'About', 'page' => 'Continuum Universes Wiki:About' ],
	[ 'label' => 'Studio', 'url' => 'https://continuum-universes.com/' ],
];
```

Use `page` for a local wiki title or `url` for an HTTPS link. The optional
`primary` flag emphasizes a link. Set the array to `[]` to hide the row.

Design
------

Imperial Night is the default reader theme. Its palette lives in
`resources/skins.continuum.styles/themes/theme-imperial-night.less`.
Shared component materials and interaction tokens live in
`resources/skins.continuum.styles/components/ComponentTokens.less`; the
component styles themselves live beside them in `components/*.less`. Edit those
files for layout and behavior so every world theme gets the same treatment.
Use the theme files for color palettes.

When reviewing a design change, check the main page, an ordinary article with
an infobox and table of contents, the search field, and the edit interface at
desktop and phone widths. The main page's wording and section order are wiki
content, edited on the wiki rather than in this repository.

Development
-----------

### Node version

It is recommended to use [nvm](https://github.com/nvm-sh/nvm) to use the version of node defined
in `.nvmrc` during local development. This ensures consistency amongst development environments.

### Coding conventions

We strive for compliance with MediaWiki conventions:

<https://www.mediawiki.org/wiki/Manual:Coding_conventions>

Additions and deviations from those conventions that are more tailored to this
project are noted at:

<https://www.mediawiki.org/wiki/Reading/Web/Coding_conventions>

### Pre-commit tests

A pre-commit hook is installed when executing `npm install`. By default, it runs
`npm test` which is useful for automatically validating everything that can be
in a reasonable amount of time. If you wish to defer these tests to be executed
by continuous integration only, set the `PRE_COMMIT` environment variable to `0`:

```bash
$ export PRE_COMMIT=0
$ git commit
```

Or more succinctly:

```bash
$ PRE_COMMIT=0 git commit
```

Skipping the pre-commit tests has no impact on Gerrit change identifier hooks.

### Hooks
See [hooks.txt](hooks.txt).
