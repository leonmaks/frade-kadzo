import * as fs from "fs/promises"
import * as path from "path"

/**
 * Represents a node in the file tree (either a file or a folder).
 */
export type FileTreeNode = {
  name: string
  path: string
  type: "file" | "directory"
  children?: FileTreeNode[]
}

/**
 * Recursively reads a directory and builds a file tree structure.
 * @param dirPath The absolute path to the directory to read.
 * @returns A promise that resolves to the FileTreeNode for the directory.
 */
export const loadFileTree = async (
  dirPath: string
): Promise<FileTreeNode> => {

  const stats = await fs.stat(dirPath)
  const node: FileTreeNode = {
    name: path.basename(dirPath),
    path: dirPath,
    type: stats.isDirectory() ? "directory" : "file",
  }

  if (stats.isDirectory()) {
    node.children = []
    const entries = await fs.readdir(dirPath, { withFileTypes: true })

    for (const entry of entries) {
      const fullPath = path.join(dirPath, entry.name)
      // Recursively call loadFileTree for each entry
      const childNode = await loadFileTree(fullPath)
      node.children.push(childNode)
    }
  }

  return node
}
