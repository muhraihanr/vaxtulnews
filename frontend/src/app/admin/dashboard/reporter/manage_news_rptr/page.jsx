"use client";

import React from "react";
import ManageNews from "../../manage_news/page";
import Sidebar from "../../sidebar/page";
import Swal from "sweetalert2";

export default function ManageNewsReporter() {
    // Sidebar dan SweetAlert sudah bisa dipakai di komponen ini
    return (
        <div className="flex">
            <Sidebar role="reporter" />
            <div className="flex-1">
                <ManageNews role="reporter" Swal={Swal} />
            </div>
        </div>
    );
}