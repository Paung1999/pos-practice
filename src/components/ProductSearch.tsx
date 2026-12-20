interface ProductSearchProps{
    value: string,
    onChange: (value: string) => void,
}

export default function ProductSearch({value, onChange}:ProductSearchProps){
    return (
        <div className={'flex flex-row gap-2'}>
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Search for Products..."
                className={'border border-gray-300 rounded-lg focus:border-indigo-600 p-2 relative'}
            />
            {value && <button onClick={()=>onChange('')} className={'text-gray-700'}>X</button>}
        </div>
    )
}