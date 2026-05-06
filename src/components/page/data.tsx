
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react"; // Default shadcn icons
import Navbar from "../ui/standardcomps/navbar";

// 1. Define your data
const users = [
    { id: "USR-01", name: "Alice Johnson", email: "alice@example.com", role: "Admin" },
    { id: "USR-02", name: "Bob Smith", email: "bob@example.com", role: "Editor" },
    { id: "USR-03", name: "Charlie Brown", email: "charlie@example.com", role: "Viewer" },
];

export default function UsersTable() {

    // 2. Define your button click handlers
    const handleEdit = (id) => {
        console.log(`Editing user ${id}`);
        // Add your edit logic here (e.g., open a modal)
        openEditModal(id);
    };

    const handleDelete = (id) => {
        console.log(`Deleting user ${id}`);
        // Add your delete logic here
    };

    return (

        <div className="w-full max-w-4xl mx-auto rounded-md border">
            <Navbar></Navbar>
            <Table>
                <TableCaption>A list of registered users.</TableCaption>

                {/* Table Header */}
                <TableHeader >
                    <TableRow >
                        <TableHead className="w-[100px]">User ID</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Role</TableHead>
                        {/* The text-right class pushes the Actions header to the right */}
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>

                {/* Table Body */}
                <TableBody >
                    {users.map((user) => (
                        <TableRow key={user.id}>
                            <TableCell className="font-medium">{user.id}</TableCell>
                            <TableCell>{user.name}</TableCell>
                            <TableCell>{user.email}</TableCell>
                            <TableCell>{user.role}</TableCell>

                            {/* Action Buttons Cell */}
                            <TableCell className="text-right">
                                <div className="flex justify-end gap-2">
                                    {/* Edit Button */}
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        onClick={() => handleEdit(user.id)}
                                        title="Edit User"
                                    >
                                        <Pencil className="h-4 w-4" />
                                        <span className="sr-only">Edit</span>
                                    </Button>

                                    {/* Delete Button */}
                                    <Button
                                        variant="destructive"
                                        size="icon"
                                        onClick={() => handleDelete(user.id)}
                                        title="Delete User"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                        <span className="sr-only">Delete</span>
                                    </Button>
                                </div>
                            </TableCell>

                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}