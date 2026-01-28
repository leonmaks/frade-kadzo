"use client"

import { cn } from "@/shared/lib/shadcn-ui-utils"
import { Button } from "@/shared/shadcn-ui/button"
import {
  ChevronRightIcon,
  // LucideIcon,
  // PlusCircleIcon,
  // DotIcon,
  // EllipsisIcon,
  // FileIcon,
  PlusIcon
} from "lucide-react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useState } from "react"
import { toast } from "sonner"
import { Hint } from "../hint/hint"

import { ContextMenu, ContextMenuContent, ContextMenuTrigger } from "@/shared/shadcn-ui/context-menu"
import {
  CreateTreeNodeDto,
  TreeNode,
} from "./defs"
import { TreeNodeIcon, TreeNodeTypeIcons } from "./tree-node-icon"
// import { archiveWrkPaperSaDto } from "@/features/wrk-papers/sa/archive-wrk-paper-sa"
// import { urlPathnameSplit } from "@/shared/lib/text/url-pathname-split"
// import { urlPathnameSectionsValues } from "@/shared/lib/text/url-pathname-sections-values"

// const Margin = ({
//   uk,
//   level
// }: {
//   uk: string,
//   level: number
// }) => {
//   const idents = []
//   for (let i = 0; i < level; i++) {
//     idents.push(
//       <Indent key={`${uk}-${i}`} />
//     )
//   }
//   return <div className="flex shrink-0">{idents}</div>
// }

//
// Tree Node Render
//

type TreeNodeRenderProps<D> = {
  treeNode: TreeNode<D>
  // treeNodeTypes: TreeNodeType
  onNew?: (data: CreateTreeNodeDto) => Promise<string>
  // onArchive?: (data: archiveWrkPaperSaDto) => Promise<void>
  onNewHint?: string
  basePath?: string
  treeNodeTypeIcons?: TreeNodeTypeIcons
  defaultNodeType?: string
  titleClassName?: string
  level: number
}

export const TreeNodeRender = <D,>({
  treeNode,
  // treeNodeTypes,
  onNew,
  // onArchive,
  onNewHint,
  basePath,
  treeNodeTypeIcons,
  defaultNodeType,
  titleClassName,
  level,
}: TreeNodeRenderProps<D>) => {
  // const func__ = "TreeNodeRender"
  const [isOpen, setIsOpen] = useState(true)
  const router = useRouter()
  const pathname = usePathname()

  // console.log(func__, "props", { treeNode })

  const isCurrentNode = () => {
    // if (treeNode.link) return treeNode.link === pathname
    const lastSegment = pathname.split("/").pop()
    return lastSegment === treeNode.key || lastSegment === treeNode.id
  }

  // console.log(func__, { onNew })

  const indentStep = 12
  const margin = indentStep * level

  const href = `${basePath || pathname}/${treeNode.id}`

  return (
    <>
      <div
        className={cn(
          "relative min-h-6 flex items-center text-sm text-muted-foreground cursor-pointer hover:bg-primary/5 group",
          isCurrentNode() && "bg-sky-200 hover:bg-sky-200",
        )}
      >

        {onNew && treeNode.id && (
          <Hint label={onNewHint || "Create Child Node"} side="right" align="end">
            <Button
              onClick={async (e) => {
                e.stopPropagation()
                const promise = onNew({
                  title: "Untitled",
                  upId: treeNode.id
                }).then(wrkPaperId => {
                  // router.push(`${pathname}/${wrkPaperId}`)
                })

                toast.promise(promise, {
                  loading: "Creating a new Work Paper...",
                  success: "New Work Paper created",
                  error: "Failed to create a new Work Paper"
                })
              }}
              variant="ghost"
              size="icon"
              className="absolute p-0 text-sm transition-opacity bg-transparent opacity-0 right-1 top-1 group-hover:opacity-100 size-4 hover:bg-neutral-300 dark:hover:bg-neutral-600"
            >
              <PlusIcon className="size-3" />
            </Button>
          </Hint>
        )}

        <div
          className={`flex w-full items-stretch`}
          style={{ marginLeft: `${margin}px` }}
        >

          {(treeNode.children && treeNode.children.length) ? (

            <div
              onClick={() => { setIsOpen(s => !s) }}
              className="flex items-center"
            >

              <div
                className="flex items-center w-3 shrink-0"
              >
                <ChevronRightIcon
                  className={cn(
                    "w-3 h-3 bg-neutral-300 dark:bg-neutral-600",
                    isOpen && "rotate-90 bg-transparent dark:bg-transparent"
                  )}
                />
              </div>
            </div>

          ) : (
            <div className="items-stretch w-3 shrink-0"></div>
          )}


          <ContextMenu>
            <ContextMenuTrigger asChild>
              <div
                // onClick={() => {

                //   // if (treeNode.link?.length) router.push(treeNode.link)
                //   // else
                //   router.push(href)
                // }}
                className="flex items-center grow"
              >

                <TreeNodeIcon
                  type={treeNode.type || defaultNodeType}
                  treeNodeTypeIcons={treeNodeTypeIcons}
                />

                <Link
                  href={href}
                  className="flex grow"
                >
                  <div
                    className={cn(
                      "ml-1 text-primary truncate",
                      titleClassName || ""
                    )}
                  >
                    {treeNode.title || "Undefined"}

                    {/* {treeNode.title || "Undefined"} */}
                  </div>
                </Link>

                {/* <div
              className="ml-auto rounded-xs opacity-0 group-hover:opacity-100 hover:bg-neutral-300 dark:hover:bg-neutral-600 p-0.5"
            // className=""
            >
              <PlusSquareIcon
                className="size-3 text-muted-foreground"
              />
            </div> */}
              </div>
            </ContextMenuTrigger>
            <ContextMenuContent>
              {/* {onArchive && (
                <ContextMenuItem
                  onClick={(e) => {
                    console.log(func__, "Archive", { id: treeNode.id })
                    e.stopPropagation()
                    const promise = onArchive({
                      id: treeNode.id
                    }).then(() => {
                      // router.push(`${pathname}/${wrkPaperId}`)
                    })

                    toast.promise(promise, {
                      loading: `Archiving Work Paper #${treeNode.id}...`,
                      success: `Work Paper #${treeNode.id} archived`,
                      error: `Failed to archive Work Paper #${treeNode.id}`
                    })
                  }}
                >
                  <TrashIcon className="size-4 mr-1" />
                  Archive
                </ContextMenuItem>
              )} */}
              {/* <ContextMenuItem>Billing</ContextMenuItem> */}
              {/* <ContextMenuItem>Team</ContextMenuItem> */}
              {/* <ContextMenuItem>Subscription</ContextMenuItem> */}
            </ContextMenuContent>
          </ContextMenu>
        </div>
      </div>

      {isOpen && treeNode.children && (
        <>
          {treeNode.children.map(n => {
            // console.log(func__, "render-children", {
            //   isOpen, children: treeNode.children, n,
            // })

            return (
              <TreeNodeRender
                key={n.key}
                treeNode={n}
                // treeNodeTypes={treeNodeTypes}
                onNew={onNew}
                // onArchive={onArchive}
                basePath={href}
                treeNodeTypeIcons={treeNodeTypeIcons}
                defaultNodeType={defaultNodeType}
                titleClassName={titleClassName}
                level={level + 1}
              />
            )
          })}
        </>
      )}
    </>
  )
}
