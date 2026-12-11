export interface Customer {
    customerId: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    status: 'Active' | 'Inactive' | 'Pending'; // Union type limits possible strings
}
