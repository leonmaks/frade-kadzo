import { ElementType } from "react"
import { DotIcon, FileIcon } from "lucide-react"

// const strokeWidth = 1.5
const className = "size-4 shrink-0 text-muted-foreground"
// const className = "size-4 shrink-0 stroke-gray-400"

export type TreeNodeTypeIcons = Record<string, ElementType>

const treeNodeTypeDefaultIcons: TreeNodeTypeIcons = {
  file: FileIcon
  //   // strokeWidth={strokeWidth}
  //   className={className}
  // />
}

const defaultIcon = DotIcon
//   // strokeWidth={strokeWidth}
//   className={className}
// />

type TreeNodeIconProps = {
  type?: string,
  treeNodeTypeIcons?: TreeNodeTypeIcons
}

export const TreeNodeIcon = ({
  type,
  treeNodeTypeIcons
}: TreeNodeIconProps) => {
  // const func__ = "TreeNodeIcon"
  // console.log(func__, "Params", { type, treeNodeTypeIcons })

  const Icon = (type && ((treeNodeTypeIcons && treeNodeTypeIcons[type])
    || treeNodeTypeDefaultIcons[type]))
    || defaultIcon

  return <Icon className={className} />
}
