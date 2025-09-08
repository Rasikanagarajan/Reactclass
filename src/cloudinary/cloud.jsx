import axios from "axios"
import { useState } from "react"

export default function Cloud(){

    let [file,setFile] = useState(null)
    let [url,setUrl] = useState("")
    let [preview,setPreview] = useState(null)

    function handleimages(e){
        let selectitem = e.target.files[0]
        setFile(selectitem)
        setPreview(URL.createObjectURL(selectitem))
    }
    async function handling() {
        let formData = new FormData
        formData.append("file",file)
        formData.append("upload_preset","MyFirstPro")
        formData.append("Cloud_name","dmdchlitz")

    
        axios.post("https://api.cloudinary.com/v1_1/dmdchlitz/image/upload",formData).then((res)=>{
            console.log(res.data.secure_url)
            setUrl(res.data.secure_url)
        }).catch((err)=>{
            console.log(err)
        })

//         axios.post("https://api.cloudinary.com/v1_1/dmdchlitz/image/upload", formData)
//   .then((res) => {
//     console.log(res.data.secure_url);
//     setUrl(res.data.secure_url);
//     localStorage.setItem("uploadedImageUrl", res.data.secure_url); // ✅ Save in localStorage
//   })
//   .catch((err) => {
//     console.log(err);
//   });
// const savedUrl = localStorage.getItem("uploadedImageUrl");

    }

    return(
        <>
        <input type="file" accept=".jpeg,.jpg,.png" onChange={handleimages}/>
        <button onClick={handling}>submit</button>
        {preview &&
        <div>
            <p>preview:</p>
            <img src={preview} alt="preview" width="200" />
        </div>
        }
        {url &&
        <div>
            <p>Upload:</p>
            <img src={url} alt="url" width="200" />
        </div>
        }
        </>
    )
}