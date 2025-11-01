import { BaseUrl } from "./BaseUrl";
import commonApi from "./CommonApi";


export const getData=async()=>{
    return await commonApi("get",`${BaseUrl}/contacts`,"") 

}
export const postData=async(reqBody)=>{
    return await commonApi("post",`${BaseUrl}/contacts`,reqBody)
}
export const deleteData=async(id)=>{
    return await commonApi("delete",`${BaseUrl}/contacts/${id}`,{})
}
export const patchData=async(id,body)=>{
return await commonApi("patch",`${BaseUrl}/contacts/${id}`,body)
} 