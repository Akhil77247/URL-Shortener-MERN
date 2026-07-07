import { useState } from "react";

const Card = () => {
    const [originalURL,setOriginalUrl] = useState("");
    const [shortCode,setShortCode] = useState("");

    const [urls, setUrls] = useState([]);

    const fetchUrls = async () => {
        const response = await fetch("http://localhost:3000/api/urls");

        const data = await response.json();

        setUrls(data);
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = {originalURL,shortCode}
        const response = await fetch(
            "http://localhost:3000/api/shorten",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            }
        );

        const data = await response.json();

        console.log(data);

        fetchUrls();

        setOriginalUrl("");
        setShortCode("");
    };


    return (
        <div className="min-h-screen w-full max-w-svw flex items-center justify-center">
            <div className="w-full max-w-sm rounded-2xl shadow-xl shadow-gray-600 flex flex-col items-center py-4">
                <h1 className="text-4xl font-semibold">Url Shortner</h1>
                <form onSubmit={handleSubmit} id="myForm" className="w-full flex flex-col items-center ">
                    <div className="w-full max-w-5/6 my-2 flex flex-col gap-1">
                        <label htmlFor="originalURL" className="text-lg font-medium">Enter URL:</label>
                        <input value={originalURL} onChange={(e)=>setOriginalUrl(e.target.value)} type="text" name="originalURL" className="border-2 border-gray-300 px-3 py-2 rounded-md" />
                    </div>
                    <div className="w-full max-w-5/6 my-2 flex flex-col">
                        <label htmlFor="shortCode" className="text-lg font-medium">Custom Short URL(optional):</label>
                        <input value={shortCode} onChange={(e)=>setShortCode(e.target.value)} type="text" name="shortCode" className="border-2 border-gray-300 px-3 py-2 rounded-md " />
                    </div>

                    <button className="my-3 bg-cyan-500 px-3 py-2 border-none rounded-xl text-lg font-medium text-white"
                        type="submit">Shorten</button>
                </form>

                <p className="text-xl font-semibold">Shortened Url</p>

                <ul className="w-full max-w-5/6 text-center break-all">

                    {
                        urls.map((item) => {
                            return <li key={item._id}>
                                <a className="text-blue-600" href={item.shortCode} target="_blank">http://localhost:3000/{item.shortCode}/</a><br/>{item.originalURL} 
                            </li>
                        })

                    }

                </ul>

            </div>
        </div>
    )
}
export default Card;
