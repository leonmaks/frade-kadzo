import { TreeNode, TreeNodeData } from "./defs"

export const composeTreeSingleInheritance = <D>({
  data,
  treeNodeInit
}: {
  data: D[]
  treeNodeInit?: (d: D) => TreeNodeData<D>
}) => {

  // const func__ = "composeTreeSingleInheritance"
  const nodesInd: { [id: string]: TreeNode<D> } = {}
  const rootsInd: { [id: string]: TreeNode<D> } = {}
  // const nodesInd: { [id: string]: TreeNode<D> } = {}

  const treeNode = (data: D) => {
    const d = treeNodeInit ? treeNodeInit(data) : data as TreeNodeData<D>
    return { ...d, key: d.id }
  }

  // Init TreeNodes & nodesInd
  data.map(d => {
    const n = treeNode(d)
    nodesInd[n.id] = n
  })

  // console.log(func__, "Tree", { nodesInd })

  for (const [k, n] of Object.entries(nodesInd)) {

    // console.log(func__, "N", { k, n })

    if (!n.upId || !nodesInd[n.upId]) {
      rootsInd[n.key!] = n

    } else {
      const up = nodesInd[n.upId]
      // TODO: Нужна ли ссылка вверх? Если да, здесь должна быть строка, а не объект.
      //   Unknown Value: React could not send it from the server. TypeError: Converting circular structure to JSON
      // --> starting at object with constructor 'Object'
      // |     property 'children' -> object with constructor 'Array'
      // |     index 0 -> object with constructor 'Object'
      // --- property 'up' closes the circle
      // n.up = up // ?
      if (!up.children) up.children = [n]
      else up.children.push(n)
    }
  }

  const roots = Object.values(rootsInd)
  return roots
}
