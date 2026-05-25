import { api } from "./axios";


export const getCharactersByPage = async (name: string, status: string, gender: string, page: string) => {
    try{
        return (await api.get(`/character/?name=${name}&status=${status}&gender=${gender}&page=${page}`))
    }catch(e){
        console.log(e)
    }
};

export const getCharacterById = async (id: string) => {
    try{
        return (await api.get(`/character/${id}`))
    }catch(e){
        console.log(e)
    }
};