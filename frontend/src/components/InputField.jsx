export default function InputField({ label, type,value,onChange, placeholder,name}){
return(
    <div className="Space-y-2">
        <p className="Font-bold capitolize">{label}</p>
        <input 
        className="h-8 text-s w-full borber-2 border-zinc-500 rounded-md px-2"
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        name={name}
        
        
        />
    </div>
)};
