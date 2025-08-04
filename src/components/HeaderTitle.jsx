

export const HeaderTitle = ({ icon: Icon, title }) => (
    <div className="flex flex-col items-center mb-6">
        <Icon className="text-blue-600 text-5xl mb-2" />
        <h1 className="text-4xl text-gray-600 font-bold tracking-wide">{title}</h1>
    </div>
);
