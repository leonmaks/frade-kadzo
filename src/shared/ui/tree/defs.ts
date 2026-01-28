// import { ReactNode } from "react"

// export type TreeNodeType = Record<string, ReactNode>

export type TreeNodeData<D> = {
  id: string
  type?: string
  title: string
  description?: string
  group?: string // TODO: not implemented yet - use it or remove!
  upId?: string
  luId?: string
  ldId?: string
  lvl?: number
  data?: D
}

export type CreateTreeNodeDto = {
  title: string
  upId?: string
}

export type TreeNode<D> = TreeNodeData<D> & {
  key?: string
  upKey?: string
  children?: TreeNode<D>[]
}
