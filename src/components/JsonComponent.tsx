import type { JsonType } from "../Types/JsonType"

interface JsonComponentProps{
  fetchdata:JsonType;
}

const JsonComponent = ({fetchdata}:JsonComponentProps) => {
  return (
    <div >
      <h1>Aqsa</h1>
      <img src="" alt="" />
    </div>
  )
}

export default JsonComponent
