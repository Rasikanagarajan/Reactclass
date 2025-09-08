import { useState, useMemo } from "react"

export default function NameList() {
    const [search, setSearch] = useState("")

    const names = ["Ravi", "Anu", "Bala", "Kumar"]

    const sortedNames = useMemo(() => {
        console.log("Sorting names...")
        return [...names].sort() 
    }, [names])

    const filteredNames = sortedNames.filter(name =>
        name.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <>
            <input
                type="text"
                placeholder="Search name"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            <ul>
                {filteredNames.map((name, index) => (
                    <li key={index}>{name}</li>
                ))}
            </ul>
        </>
    )
}
