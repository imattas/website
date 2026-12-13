import { sortPosts, allCoreContent } from 'pliny/utils/contentlayer'
import { allBlogs, allResearch } from 'contentlayer/generated'
import Main from './main'

export default function Page() {
  const posts = allCoreContent(sortPosts(allBlogs))
  const research = [...allResearch].sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
  return <Main posts={posts} research={research} />
}
