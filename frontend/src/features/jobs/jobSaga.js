import { call, put, takeLatest } from "redux-saga/effects";
import api from "../../services/axiosIntance";
import {getjobRequest,getjobSuccess,getjobFailure, selectedJobSuccess, selectedJobFailure, selectedJobRequest} from './jobSlice'


function* fetchAllJObs (action) {
    try {
        const fetchRes = yield call(api.get,"/job/getall",action.payload,
             {
               withCredentials: true,
             }

        );
        console.log("Alljobs Data",fetchRes.data)
        yield put(getjobSuccess(fetchRes.data.jobs))
        
    } catch (error) {

        yield put(getjobFailure(error))
        
    }
}

function* fetchsingleJobs (action) {
    try {
        const singleRes = yield call(api.get,`/job/${action.payload}`,
            {
                withCredentials:true,
            }
        )
        console.log("selected Jobs Data", singleRes.data.job)
        yield put (selectedJobSuccess(singleRes.data.job))
        
    } catch (error) {

        yield put(selectedJobFailure(error.message))
        
    }

}





export  function* jobSaga () {

    yield takeLatest(getjobRequest.type,fetchAllJObs)
    yield takeLatest(selectedJobRequest.type, fetchsingleJobs)

}