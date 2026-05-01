// @ts-nocheck
import * as __fd_glob_5 from "../content/docs/tutoriales/use-video.mdx?collection=docs"
import * as __fd_glob_4 from "../content/docs/tutoriales/use-video.en.mdx?collection=docs"
import * as __fd_glob_3 from "../content/docs/index.mdx?collection=docs"
import * as __fd_glob_2 from "../content/docs/index.en.mdx?collection=docs"
import * as __fd_glob_1 from "../content/docs/document1.mdx?collection=docs"
import * as __fd_glob_0 from "../content/docs/document1.en.mdx?collection=docs"
import { server } from 'fumadocs-mdx/runtime/server';
import type * as Config from '../source.config';

const create = server<typeof Config, import("fumadocs-mdx/runtime/types").InternalTypeConfig & {
  DocData: {
  }
}>({"doc":{"passthroughs":["extractedReferences"]}});

export const docs = await create.docs("docs", "content/docs", {}, {"document1.en.mdx": __fd_glob_0, "document1.mdx": __fd_glob_1, "index.en.mdx": __fd_glob_2, "index.mdx": __fd_glob_3, "tutoriales/use-video.en.mdx": __fd_glob_4, "tutoriales/use-video.mdx": __fd_glob_5, });