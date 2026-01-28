import {
  TreeNode,
  // TreeNodeData
} from "./defs"

export const composeTree = <D>(
  data: D[],
  nodeInit?: (d: D) => TreeNode<D>
) => {
  const func__ = "composeTree"

  const rootsInd: { [id: string]: TreeNode<D> } = {}
  const nodesInd: { [id: string]: TreeNode<D> } = {}
  const upsInd: { [id: string]: TreeNode<D> } = {}

  // Init TreeNode, nodesInd, upsInd
  data.map(d => {
    const n = nodeInit ? nodeInit(d) : d as TreeNode<D>

    const localKey = `${n.id}${(n.lvl !== undefined) ? ("-" + n.lvl) : ""}`
    n.upKey = n.luId ? `${n.upId}${(n.lvl !== undefined) ? ("-" + (n.lvl - 1)) : ""}` : ""
    n.key = `${localKey}${(n.upKey.length > 0) ? ("." + n.upKey) : ""}`
    console.log(func__, { localKey, upKey: n.upKey, key: n.key })

    // n.key = `${n.id}${n.lvl !== undefined && "-" + n.lvl}${n.upKey.length && "." + n.upKey}`

    // console.log(func__, "Edge", { key: n.key, upKey: n.upKey, data: n.data, title: n.title })

    // if (!n.luId) {
    //   //
    //   // Root
    //   //
    //   n.key = `${n.id}${n.lvl !== undefined && "-" + n.lvl}`
    //   // n.key = `${n.id}${n.ldId ? "-" + n.ldId : ""}${n.lvl !== undefined ? "-" + n.lvl : ""}`
    //   console.log(func__, "Root", { key: n.key, data: n.data, title: n.title })

    // } else if (n.ldId) {
    //   //
    //   // Node
    //   //
    //   n.upKey = `${n.upId}${n.lvl === undefined ? "" : "-" + (n.lvl - 1)}`
    //   n.key = `${n.id}${n.lvl === undefined ? "" : "-" + n.lvl}.${n.upKey}`
    //   // n.key = `${n.id}-${n.ldId}${n.lvl !== undefined ? "-" + n.lvl : ""}`
    //   // n.upKey = `${n.upId}-${n.luId}${n.lvl !== undefined ? "-" + (n.lvl - 1) : ""}`
    //   console.log(func__, "Edge", { key: n.key, upKey: n.upKey, data: n.data, title: n.title })

    // } else if (!n.ldId) {
    //   //
    //   // Edge
    //   //
    //   n.upKey = `${n.upId}${n.lvl === undefined ? "" : "-" + (n.lvl - 1)}`
    //   n.key = `${n.id}${n.lvl === undefined ? "" : "-" + n.lvl}.${n.upKey}`
    //   // n.key = `${n.id}${n.lvl !== undefined ? "-" + n.lvl : ""}`
    //   // n.upKey = `${n.upId}-${n.luId}${n.lvl !== undefined ? "-" + (n.lvl - 1) : ""}`
    //   console.log(func__, "Edge", { key: n.key, upKey: n.upKey, data: n.data, title: n.title })

    // }

    nodesInd[n.key] = n
    upsInd[localKey] = n
    // if (n.upKey) upsInd[n.upKey] = n
  })

  console.log(func__, { rootsInd, nodesInd, upsInd })

  // const keys = Object.values(nodesInd).map(({ key, upKey }) => ({
  //   key, upKey
  // }))
  // console.log(func__, "Tree", { keys })

  // console.log(func__, "Tree", { nodesInd })

  // Create child-2-parent relations
  for (const n of Object.values(nodesInd)) {

    // console.log(func__, { n })
    // console.log(func__, { key: n.key, upKey: n.upKey, data: n.data, title: n.title, upKeyF: !n.upKey, upsIndF: n.upKey ? !upsInd[n.upKey] : false })

    //   // console.log(func__, "N", { k, n })

    // Root nodes (with no parents)
    if (!n.upKey || !upsInd[n.upKey]) rootsInd[n.key!] = n

    // Link child-2-parent
    else {

      // if (n.group) {
      //   console.log(func__, { key: n.key, upKey: n.upKey, type: n.type, group: n.group })
      // }

      const up = upsInd[n.upKey]
      // const up = nodesInd[n.upKey]
      if (!up.children) up.children = [n]
      else up.children.push(n)
    }
  }

  const roots = Object.values(rootsInd)
  return roots
}
