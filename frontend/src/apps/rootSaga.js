import { all } from "redux-saga/effects";
import { authSaga } from "../features/auths/authSaga";
import { jobSaga}  from "../features/jobs/jobSaga";
import { applicationSaga } from "../features/appliactions/applicationSaga";
import {postjobSaga} from "../features/Postjobs/postjobSaga";
import {applicantsSaga} from "../features/applicants/applicantsSaga";
import {myjobSaga} from "../features/Viewjobs/myjobSaga";

export default function* rootSaga() {
  yield all([authSaga(), 
    jobSaga(), 
    applicationSaga(), 
    postjobSaga(),
    applicantsSaga(),
    myjobSaga()
]);
}
