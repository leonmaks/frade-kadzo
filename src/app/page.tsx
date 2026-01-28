import { composeTree } from "@/shared/ui/tree/composeTree"
import { TreeNode } from "@/shared/ui/tree/defs"
import { Tree } from "@/shared/ui/tree/tree"
import {
  FileTreeNode,
  loadFileTree
} from "@/shared/utils/file/load-file-tree"

export default async function Page() {
  const func__ = "RootPage"

  const top = "./src"

  const roots = []
  roots[0] = await loadFileTree(top)
  // .then(tree => console.log(JSON.stringify(tree, null, 2)))
  // .catch(err => console.error("Error loading file tree:", err))

  // console.log(func__, { fileTree: JSON.stringify(fileTree, null, 2) })

  const nodeInit = (data: FileTreeNode) => {
    const node: TreeNode<FileTreeNode> = {
      id: data.name,
      type: data.type,
      title: data.name,
      data
    }

    return node
  }

  const tree = composeTree<FileTreeNode>(roots, nodeInit)

  console.log(func__, { tree })

  return (
    <div>
      <Tree
        tree={tree}
      />
    </div>
  )
}
