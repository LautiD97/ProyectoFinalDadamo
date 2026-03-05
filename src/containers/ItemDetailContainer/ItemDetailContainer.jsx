import { useParams } from "react-router-dom"

function ItemDetailContainer() {
  const { itemId } = useParams()

  return (
    <div>
      <h1>Detalle del producto</h1>
      <h2>ID: {itemId}</h2>
    </div>
  )
}

export default ItemDetailContainer