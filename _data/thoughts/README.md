# Daily thoughts

Add one `.yml` file here per thought, for example `06-window.yml`.

```yaml
en: "A rainy window turns every streetlight into a watercolor."
zh: "下雨时，车窗把每一盏路灯都画成了水彩。"
```

Either language can stand alone. Pages without a translation show the available text.
Use plain text. For a longer note, use YAML's `|` for multiple lines.

To make the whole thought clickable, add a top-level `url` with the full
address, as in [02-slipland.yml](02-slipland.yml).

For a signed quote, add an optional `author` block with an `en` or `zh` name
and an optional homepage `url`. To show a screenshot below the thought, put it in
`images/thoughts/` and set `image` to its filename. Visitors can tap it to enlarge
it on the same page. See [01-confidence.yml](01-confidence.yml).

Publish changes with the site. All files in the folder are public. The ball cycles
through them in filename order, changing at midnight in Chicago. Editing the set
of files can change today's selection. Removing all entries hides the ball.
