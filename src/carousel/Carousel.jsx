import { useState } from "react";

export default function Carousel() {
  let [count, setCount] = useState(0);

  const img = [
    "https://www.nylabone.com/-/media/project/oneweb/nylabone/images/dog101/activities-fun/10-great-small-dog-breeds/maltese-portrait.jpg?h=448&w=740&hash=B111F1998758CA0ED2442A4928D5105D",
    "https://c.files.bbci.co.uk/f446/live/4b985f70-6c61-11f0-8bcf-7bba5a381a84.jpg",
    "https://cdn.i-scmp.com/sites/default/files/styles/square/public/d8/yp/images/c3ce29c0-5f5b-11ea-be3e-43af5536d789imagehires113735.jpg?itok=T8vqdPsy",
    "https://cdn.shopify.com/s/files/1/0086/0795/7054/files/German_Shepherds.jpg?v=1747644582",
    "https://c.files.bbci.co.uk/18d0/live/88ff5600-d979-11ef-a5c8-1da73bd59591.jpg"
  ];

  // function next() {
  //   setCount((Count) => (Count + 1) % img.length);
  // }
  function next(){
    if(count < img.length -1){
      setCount(count+1)
    }
    else{
      setCount(0)
    }
  }

  return (
    <>
      <h1>Image</h1>
      <img src={img[count]} alt="dog" style={{ width: "400px", height: "auto" }} />
      <br />
      <button onClick={next}>Next</button>
    </>
  );
}
