import { File, Files, Folder } from "fumadocs-ui/components/files";
import defaultComponents from "fumadocs-ui/mdx";
import { Mermaid } from "@/components/mermaid";

/** What a docs page can render: the Fumadocs defaults, plus what `files` and `mermaid` code blocks become. */
const mdxComponents = { ...defaultComponents, File, Files, Folder, Mermaid };

export default mdxComponents;
