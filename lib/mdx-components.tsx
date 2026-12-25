import { File, Files, Folder } from "fumadocs-ui/components/files";
import defaultComponents from "fumadocs-ui/mdx";

/** What a docs page can render: the Fumadocs defaults, plus the file tree a `files` code block becomes. */
const mdxComponents = { ...defaultComponents, File, Files, Folder };

export default mdxComponents;
