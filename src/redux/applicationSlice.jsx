import { createSlice } from "@reduxjs/toolkit";

const applicationSlice = createSlice({
    name: "enrollment",
    initialState: {
        applicants: null,
    },
    reducers: {
        //actions
        setApplicants:(state, action) => {
            state.applicants = action.payload;
        },
    }
});
export const {setApplicants} = applicationSlice.actions;
export default applicationSlice.reducer