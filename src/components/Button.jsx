
export const Button = ({ text, onClick, color }) => {
    return (
        <button 
            className={`px-4 py-2 rounded-lg ${color} text-white hover:opacity-90 transition`} 
            onClick={onClick}
        >
            {text}
        </button>
    );
};


