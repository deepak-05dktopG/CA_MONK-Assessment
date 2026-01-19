import axios from 'axios';

const API_URL = 'http://localhost:3001/blogs';

export interface Blog {
    id: string;
    title: string;
    category: string[];
    description: string;
    date: string;
    coverImage: string;
    content: string;
}

export const getBlogs = async (): Promise<Blog[]> => {
    const response = await axios.get(API_URL);
    return response.data;
};

export const getBlogById = async (id: string): Promise<Blog> => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
};

export const createBlog = async (blog: Omit<Blog, 'id'>): Promise<Blog> => {
    const response = await axios.post(API_URL, {
        ...blog,
        id: crypto.randomUUID(), // Ensure ID generation if server doesn't
        date: new Date().toISOString(),
    });
    return response.data;
};
