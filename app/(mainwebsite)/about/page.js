
import { Pacifico } from "next/font/google"
const pacificoFont = Pacifico({
    weight: "400",
})
function page() {
  return (
    <div>
        <h1 className={`${pacificoFont.className} text-5xl font-bold text-center mt-5`}>About page</h1>
    </div>
  )
}
export default page
