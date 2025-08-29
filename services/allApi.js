import BASEURL from "./baseUrl";
import commonAPI from "./CommonApi";

// add resumeAPI -POST
export const addResumeAPI = async (resume) => {
  return await commonAPI("POST", `${BASEURL}/all-resumes`, resume);

};

// edit ResumeAPI -PUT : called by edit when u[date button click]
export const editResumeAPI= async(id,resume)=>{
  return  await commonAPI('PUT',`${BASEURL}/all-resumes/${id}`,resume)
}


//add HistoryAPI  -POSTT

export const addDownLoadhistoryAPI= async(resume)=>{
  return  await commonAPI('POST',`${BASEURL}/history`,resume)
}
//getHistoryAPI  - GET : called by history component when it open in browser ( useeffect)

export const getHistoryAPI= async ()=>{
  return await commonAPI('GET',`${BASEURL}/history`,{})
}
//deleteHistoryAPI -DELETE : called by when delete button clicked
export const deleteHistoryAPI= async (id)=>{
  return await commonAPI('DELETE',`${BASEURL}/history/${id}`,{})
}


//get a resumeAPI -get: edit component when it open in the browser(useeffect)

export const getResumeAPI= async(id)=>{
  return await commonAPI("GET", `${BASEURL}/all-resumes/${id}`, {});

}

