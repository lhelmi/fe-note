import React from "react";
import { Card } from "antd";
import { Avatar, Tooltip } from "antd";
import { RiLockLine, RiLockUnlockLine, RiShareForwardFill, RiStarFill } from "react-icons/ri";

const CardNote = ({note}) => {
    let lock = <RiLockUnlockLine size={25} className="text-neutral-600"/>
    if(note?.status == "Public") lock = <RiLockLine size={25} className="text-neutral-600"/>
    
    return (
        <div className="relative">
            <Card className="note-card rounded-2xl! cursor-pointer shadow-lg border-neutral-900" hoverable tabIndex={0}>
                <h3 className="font-semibold mb-2 text-neutral-800 text-xl sm:text-base">
                    {note?.title}
                </h3>

                <div
                    className="text-sm text-neutral-800 font-normal wrap-break-word"
                    dangerouslySetInnerHTML={{__html : note?.content}}
                />

                <div className="flex flex-row gap-3 mt-3 justify-between">
                    <div className="flex items-center gap-3">
                        <Avatar
                            src={note?.user?.profile || undefined}
                            alt="Profile Image"
                            size={42}
                        />
                        <div className="flex flex-col ">
                            <h4 className="text-base font-semibold truncate">{note?.user?.username || undefined}</h4>
                            <p className="text-xm font-normal">{note?.date}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <Tooltip title={"Private status"}>
                            {lock}
                        </Tooltip>
                        <Tooltip title={"Favorite"}>
                            <RiStarFill size={25} className="text-neutral-600"/>
                        </Tooltip>
                        <Tooltip title={"Share"}>
                            <RiShareForwardFill size={25} className="text-neutral-600"/>
                        </Tooltip>

                    </div>
                </div>
            </Card>
        </div>
    );
}

export default CardNote;