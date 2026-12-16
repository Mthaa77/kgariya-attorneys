"use client";

import { BookingDialog } from "./booking-dialog";
import { CallbackDialog } from "./callback-dialog";
import { SearchDialog } from "./search-dialog";
import { ThreeQuestions } from "./three-questions";

export default function Dialogs() {
  return (
    <>
      <BookingDialog />
      <CallbackDialog />
      <SearchDialog />
      <ThreeQuestions />
    </>
  );
}
