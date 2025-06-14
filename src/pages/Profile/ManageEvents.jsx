import React, { Suspense } from 'react';
import useAuth from '../../hooks/useAuth';
import ManageEventList from './ManageEventList';
import { eventsCreatedByEmail } from '../../hooks/eventsApi';

const ManageEvents = () => {
    const {user} = useAuth();
    console.log('token in the contex', user.accessToken);
    return (
        <div>
            <Suspense>
                <ManageEventList
                eventsCreatedByEmail={eventsCreatedByEmail(user.email, user.accessToken)}
                ></ManageEventList>
            </Suspense>
            
        </div>
    );
};

export default ManageEvents;