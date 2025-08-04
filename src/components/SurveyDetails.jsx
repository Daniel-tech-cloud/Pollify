

export const SurveyDetails = ({ title, setTitle, description, setDescription }) => {
    return (
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Survey Details</h2>
            
            <label className="block text-gray-600 text-sm mb-1">Survey Title</label>
            <input 
                type="text" 
                placeholder="Enter survey title" 
                className="w-full p-2 border rounded mb-4"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <label className="block text-gray-600 text-sm mb-1">Description</label>
            <textarea 
                placeholder="Enter survey description" 
                className="w-full p-2 border rounded"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />
        </div>
    );
};

