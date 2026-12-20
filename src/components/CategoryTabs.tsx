interface CategoryTabsProps{
    categories: string[];
    value: string;
    onChange: (value: string) => void;
}

export default function CategoryTabs({categories,value,onChange}:CategoryTabsProps){

    return (
        <div className={'p-4 gap-4 flex flex-rows '}>
            {
                categories.map((category) => (
                    <button
                        key={category}
                        onClick={()=>onChange(category)}
                        className={`min-h-4 p-4 rounded-sm font-semibold ${value === category ? 'bg-blue-600 text-white': 'bg-gray-100 text-gray-700'}`}
                    >

                        {category}

                    </button>
                ))
            }
        </div>
    )

}