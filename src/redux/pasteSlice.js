import { createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

const initialState = {
  pastes: localStorage.getItem("pastes")
    ? JSON.parse(localStorage.getItem("pastes"))
    : [],
};

export const pasteSlice = createSlice({
  name: "pastes",
  initialState,
  reducers: {
    // reducers
    addPastes: (state, action) => {
      const paste = action.payload;

      // add a check paste already exists
      const matched = state.pastes.filter(
        (paste) => paste.title === action.payload.title
      );

      if (!matched.length > 0) {
        state.pastes.push(paste);
        localStorage.setItem("pastes", JSON.stringify(state.pastes));
        toast.success("Paste Created Sucessfully");
      } else {
        toast.error("Paste Already Exists");
      }
    },
    updatePastes: (state, action) => {
      const paste = action.payload;
      const index = state.pastes.findIndex((item) => item._id === paste._id);

      if (index >= 0) {
        state.pastes[index] = paste;

        localStorage.setItem("pastes", JSON.stringify(state.pastes));

        toast.success("Paste updated");
      }
    },
    resetAllPastes: (state) => {
      state.pastes = [];

      localStorage.removeItem("pastes");
    },
    removePastes: (state, action) => {
      const removeId = action.payload;
      state.pastes = state.pastes.filter((paste) => paste._id !== removeId);
      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast.success("Paste Deleted");
    },
  },
});

export const { addPastes, updatePastes, resetAllPastes, removePastes } =
  pasteSlice.actions;

export default pasteSlice.reducer;
