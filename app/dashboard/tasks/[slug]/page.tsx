import { Suspense } from "react";

interface PageProps {
    params: Promise<{slug: string}>;
}

const TaskContent = async ({ params }: PageProps) => {
    const { slug } = await params;
    console.log(slug)
    return (
        <div>
            <h1>Task Category: {slug}</h1>
        </div>
    );
};

const TaskPage = ({ params }: PageProps) => {
    return (
        <Suspense fallback={<div>Loading tasks...</div>}>
            <TaskContent params={params} />
        </Suspense>
    );
};

export default TaskPage;