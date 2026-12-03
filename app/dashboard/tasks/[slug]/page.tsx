import TaskContainer from "@/components/containers/task_container";
import { Suspense } from "react";

interface PageProps {
    params: Promise<{slug: string}>;
}

const TaskContent = async ({ params }: PageProps) => {
    const { slug } = await params;
    console.log(slug)
    return (
        <TaskContainer/>
    );
};

const DynamicTaskPage = ({ params }: PageProps) => {
    return (
        <Suspense fallback={<div>Loading tasks...</div>}>
            <TaskContent params={params} />
        </Suspense>
    );
};

export default DynamicTaskPage;