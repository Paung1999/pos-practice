
const developers = [
    { id: 1, name: "Mg Mg" },
    { id: 2, name: "Alice" },
    { id: 3, name: "Bob" },
]

const task = [
    { id: 1, title: "Login page",    developerId: 1, status: "FINISH_SUCCESS",  date: "2026-12-02" },
    { id: 2, title: "Stock search",  developerId: 1, status: "FINISH_SUCCESS",  date: "2026-12-05" },
    { id: 3, title: "Print invoice", developerId: 1, status: "FINISH_FAIL",     date: "2026-12-08" },
    { id: 4, title: "Barcode scan",  developerId: 1, status: "TESTING_SUCCESS", date: "2026-12-10" },
    { id: 5, title: "Sales report",  developerId: 2, status: "FINISH_SUCCESS",  date: "2026-12-03" },
    { id: 6, title: "Tax setting",   developerId: 2, status: "TESTING_FAIL",    date: "2026-12-11" },
    { id: 7, title: "User roles",    developerId: 2, status: "TESTING_SUCCESS", date: "2026-12-15" },
    { id: 8, title: "Dashboard",     developerId: 2, status: "IN_PROGRESS",     date: "2026-12-20" },
    { id: 9, title: "Old bug fix",   developerId: 1, status: "FINISH_SUCCESS",  date: "2026-11-28" },
]

function getTasksByMonthly(tasks,month){
    return tasks.filter((task) => task.date.startsWith(month))
}
function countTasks(tasks, developerId, status){
    return tasks.filter((task) => task.developerId === developerId && task.status === status).length;
}

function buildReport(developers , tasks){
    return developers.map((dev)=>({
        id: dev.id,
        name: dev.name,
        finish: {
            success: countTasks(tasks,dev.id, 'FINISH_SUCCESS'),
            fail: countTasks(tasks, dev.id, 'FINISH_FAIL'),
        },
        testing:{
            success: countTasks(tasks,dev.id, 'TESTING_SUCCESS'),
            fail: countTasks(tasks,dev.id, 'TESTING_FAIL'),
        },
        inProgress: countTasks(tasks,dev.id, 'IN_PROGRESS'),
    }))
}

export default function DevReport(){
    const decTasks = getTasksByMonthly(task,'2026-12');
    const report = buildReport(developers,decTasks);

    return(
            <table>
                <thead>
                    <tr>
                        <th colSpan={2}></th>
                        {
                            report.map(dev => (
                                <th id={dev.id}>{dev.name}</th>
                            ))
                        }
                        <th>Total Count</th>
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td rowSpan={3}>Finish</td>
                        <td>Count</td>
                        {
                            report.map(dev => (
                                <td id={dev.id}>{dev.finish.success + dev.finish.fail || '-'} </td>
                            ))
                        }
                        <td>{report.reduce((sum,dev)=> sum + dev.finish.success + dev.finish.fail,0)}</td>

                    </tr>
                    <tr>
                        <td>Success</td>
                        {
                            report.map(dev => (
                                <td>{dev.finish.success}</td>
                            ))
                        }
                        <td>{report.reduce((sum,dev)=> sum + dev.finish.success,0)}</td>
                    </tr>
                    <tr>
                        <td>Fail</td>
                        {
                            report.map(dev=>(
                                <td id={dev.id}>{dev.finish.fail}</td>
                            ))
                        }
                        <td>{report.reduce((sum,dev)=> sum + dev.finish.fail,0)}</td>
                    </tr>

                    <tr>
                        <td rowSpan={3}>Testing</td>
                        <td>Count</td>
                        {
                            report.map(dev => (
                                <td>{dev.testing.success + dev.testing.fail || '-'}</td>
                            ))
                        }
                        <td>{report.reduce((sum,dev)=> sum + dev.testing.success + dev.testing.fail,0)}</td>
                    </tr>
                    <tr>
                        <td>Success</td>
                        {
                            report.map(dev => (
                                <td>{dev.testing.success}</td>
                            ))
                        }
                        <td>{report.reduce((sum,dev)=> sum + dev.testing.success ,0)}</td>
                    </tr>
                    <tr>
                        <td>Fail</td>
                        {
                            report.map(dev => (
                                <td>{dev.testing.fail}</td>
                            ))
                        }
                        <td>{report.reduce((sum,dev)=> sum + dev.testing.fail ,0)}</td>
                    </tr>
                    <tr>
                        <td>In Progress</td>
                        {
                            report.map(dev => (
                                <td>{dev.inProgress}</td>
                            ))
                        }
                        <td>{report.reduce((sum,dev)=> sum + dev.inProgress ,0)}</td>
                    </tr>


                </tbody>
            </table>

    )
}
