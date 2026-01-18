function DataTable(){
    return(
          
            <table className="table-data">
                <thead>
                  <tr> 
                    <th scope="col">Name</th>
                    <th scope="col">Email</th>
                    <th scope="col">Status</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Naveen</td>
                        <td>ad@gmail.com</td>
                        <td className="status-active">Active</td>
                    </tr>
                    <tr>
                        <td>Nilesh</td>
                        <td>md@gmail.com</td>
                        <td className="status-pending">Pending</td>
                    </tr>

                    <tr>
                        <td>Nikhil</td>
                        <td>nk@gmail.com</td>
                        <td className="status-pending">Pending</td>
                    </tr>
                    <tr>
                        <td>Shyam</td>
                        <td>ash@gmail.com</td>
                        <td className="status-active">Active</td>
                    </tr>
                </tbody>
            </table>
          
    )
}
export default DataTable;