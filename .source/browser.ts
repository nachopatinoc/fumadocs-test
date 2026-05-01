// @ts-nocheck
import { browser } from 'fumadocs-mdx/runtime/browser';
import type * as Config from '../source.config';

const create = browser<typeof Config, import("fumadocs-mdx/runtime/types").InternalTypeConfig & {
  DocData: {
  }
}>();
const browserCollections = {
  docs: create.doc("docs", {"document1.en.mdx": () => import("../content/docs/document1.en.mdx?collection=docs"), "document1.mdx": () => import("../content/docs/document1.mdx?collection=docs"), "index.en.mdx": () => import("../content/docs/index.en.mdx?collection=docs"), "index.mdx": () => import("../content/docs/index.mdx?collection=docs"), "tutoriales/use-video.en.mdx": () => import("../content/docs/tutoriales/use-video.en.mdx?collection=docs"), "tutoriales/use-video.mdx": () => import("../content/docs/tutoriales/use-video.mdx?collection=docs"), }),
};
export default browserCollections;