// "use client"

// import { useState } from "react"
// import { isEmpty } from "lodash-es"
// import { usePathname, useRouter } from "next/navigation"
import {
  ChevronRightIcon,
  DotIcon,
  EllipsisIcon,
  FileIcon,
  LucideIcon,
  PlusIcon,
  // DotIcon,
} from "lucide-react"

import { cn } from "@/shared/lib/shadcn-ui-utils"
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from "@/shared/shadcn-ui/dropdown-menu"

import {
  CreateTreeNodeDto,
  TreeNode,
  // TreeNodeType
} from "./defs"
// import { Hint } from "../hint/hint"
// import { Button } from "@/shared/shadcn-ui/button"

import { TreeNodeTypeIcons } from "./tree-node-icon"
import { TreeNodeRender } from "./tree-node-render"
// import { archiveWrkPaperSaDto } from "@/features/wrk-papers/sa/archive-wrk-paper-sa"

//
// Tree
//

type TreeProps<D> = {
  tree: TreeNode<D>[]
  // treeNodeTypes?: TreeNodeType
  onNew?: (data: CreateTreeNodeDto) => Promise<string>
  // onArchive?: (data: archiveWrkPaperSaDto) => Promise<void>
  basePath?: string
  treeNodeTypeIcons?: TreeNodeTypeIcons
  defaultNodeType?: string
  titleClassName?: string
}

export function Tree<D>({
  tree,
  // treeNodeTypes = {},
  onNew,
  // onArchive,
  basePath,
  treeNodeTypeIcons,
  defaultNodeType,
  titleClassName,
}: TreeProps<D>) {
  // const func__ = "Tree"

  // console.log(func__, "Props", { defaultNodeType })

  return (
    <div className="flex flex-col">
      {tree.map(n => {
        // console.log(func__, "map", { n })
        return (
          <TreeNodeRender<D>
            key={n.key}
            treeNode={n}
            // treeNodeTypes={treeNodeTypes}
            onNew={onNew}
            // onArchive={onArchive}
            basePath={basePath}
            treeNodeTypeIcons={treeNodeTypeIcons}
            defaultNodeType={defaultNodeType}
            titleClassName={titleClassName}
            level={0}
          />
        )
      })}
    </div>
  )
}
