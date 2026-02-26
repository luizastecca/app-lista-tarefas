export type Task = {
    id: string;
    title: string;
    completed: boolean;
    category: 'Pessoal' | 'Trabalho' | 'Estudos'; 
};

    const categoryColors = { 
    Pessoal: '#8255ffff', 
    Trabalho: '#bb55ffff', 
    Estudos: '#ff55f1ff' };