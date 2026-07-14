import React, { useEffect, useState } from "react";
import { Trash } from "lucide-react"

const Tableformate = () => {

    const [formdata, setFormData] = useState([])
    console.log("formdata", formdata)

    useEffect(() => {
        fetch(`http://localhost:8000/fetch-formdata`, {
            method: 'GET'
        })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    setFormData(data.form)
                }
                else {
                    alert(data.message)
                }
            })
            .catch(err => {
                console.log("Error in fetch formdata")
            })
    }, [])


    const handleDelete = (id) => {

        console.log("user id", id)
        fetch(`http://localhost:8000/delete-user/${id}`, {
            method: 'DELETE'
        })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    alert(data.message)
                    window.location.reload()
                }
                else {
                    alert(data.message)
                }
            })
            .catch(err => {
                console.log("Error in delete user")
            })
    }




    return (
        <div className="flex justify-center mt-10">
            <table cellPadding="15" className="border">
                <thead className=" bg-blue-50 text-blue-600">
                    <tr>
                        <th className="border">S.No</th>
                        <th className="border">First Name</th>
                        <th className="border">Last Name</th>
                        <th className="border">Email</th>
                        <th className="border">Phone</th>
                        <th className="border">Gender</th>
                        <th className="border">Action</th>
                    </tr>
                </thead>

                <tbody>
                    {formdata.map((item, index) => (
                        <tr key={item._id}>
                            <td className="border">{index + 1}</td>
                            <td className="border">{item.firstName}</td>
                            <td className="border">{item.lastName}</td>
                            <td className="border">{item.email}</td>
                            <td className="border">{item.phone}</td>
                            <td className="border">{item.gender}</td>
                            <td className="border">


                                <span onClick={() => handleDelete(item._id)} title="delete" className="text-red-500 hover:text-red-700"> <Trash size={14} /></span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Tableformate;