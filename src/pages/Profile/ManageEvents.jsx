import React, { Suspense } from 'react';
import useAuth from '../../hooks/useAuth';
import ManageEventList from './ManageEventList';
import { eventsCreatedByEmail } from '../../hooks/eventsApi';

const ManageEvents = () => {
    const {user} = useAuth();
    return (
        <div>
            <Suspense>
                <ManageEventList
                eventsCreatedByEmail={eventsCreatedByEmail(user.email)}
                ></ManageEventList>
            </Suspense>
            
        </div>
    );
};

export default ManageEvents;