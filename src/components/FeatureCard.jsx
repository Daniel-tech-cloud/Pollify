
import { useNavigate } from "react-router-dom";

export const FeatureCard = ({ icon: Icon, title, description, buttonText, buttonColor, link }) => {
    const navigate = useNavigate();

    return (
        <div className="p-6 bg-white shadow-lg rounded-lg flex flex-col items-center text-center">
            <Icon className="text-blue-500 text-4xl mb-4" />
            <h3 className="text-xl text-blue-500 font-semibold mb-2">{title}</h3>
            <p className="text-gray-600 mb-4">{description}</p>
            <button 
                className={`px-4 py-2 text-white rounded-lg ${buttonColor} hover:opacity-90 transition`} 
                onClick={() => navigate(link)}
            >
                {buttonText}
            </button>
        </div>
    );
};


