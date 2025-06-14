import React, { Suspense } from 'react';
import JoinEventApplicaitons from '../JoinEventApplicaitons';
import useAuth from '../../hooks/useAuth';
import { joinEventApplicationsPromise } from '../../hooks/JoinEventAppAPi';



const JoinedEvents = () => {
    const {user} = useAuth()
    return (
        <div>
            <Suspense fallback={'loading...'}>
                <JoinEventApplicaitons
            joinEventApplicationsPromise={joinEventApplicationsPromise(user.email, user.accessToken)}
            ></JoinEventApplicaitons>
            </Suspense>
        </div>
    );
};

export default JoinedEvents;