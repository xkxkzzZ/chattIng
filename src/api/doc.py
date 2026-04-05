@app.post("/actions/initarm", response_model=ActionResponse)
def action_initarm():
    return run_action("initarm()", lambda: initarm_skill.initarm())


@app.post("/actions/inithand", response_model=ActionResponse)
def action_inithand():
    return run_action("inithand()", lambda: inithand_skill.inithand())


@app.post("/actions/lift", response_model=ActionResponse)
def action_lift():
    return run_action("lift()", lambda: mv_skill.lift())


@app.post("/actions/lower", response_model=ActionResponse)
def action_lower():
    return run_action("lower()", lambda: mv_skill.lower())


@app.post("/actions/move_to", response_model=ActionResponse)
def action_move_to(req: MoveToRequest):
    name = (req.name or "").strip()
    if not name:
        raise HTTPException(status_code=400, detail="move_to name cannot be empty")
    return run_action(f"move_to('{name}')", lambda: mv_skill.move_to(obj_name=name))


@app.post("/actions/pull", response_model=ActionResponse)
def action_pull(req: SideDistanceRequest):
    try:
        side = normalize_side(req.side)
        dist = float(req.dist_m)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

    return run_action(
        f"pull('{side}', {dist:.3f})",
        lambda: pull_skill.pull(side, dist, verbose=True),
    )


@app.post("/actions/push", response_model=ActionResponse)
def action_push(req: SideDistanceRequest):
    try:
        side = normalize_side(req.side)
        dist = float(req.dist_m)
        if not (0.1 <= dist <= 0.3):
            raise ValueError("push dist_m must be in [0.1, 0.3]")
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

    return run_action(
        f"push('{side}', {dist:.3f})",
        lambda: push_skill.push(side, dist, verbose=True),
    )


@app.post("/actions/grasp", response_model=ActionResponse)
def action_grasp():
    def grasp_seq():
        grasp_skill.set_init("target", verbose=True)
        grasp_skill.sync_grasp_with_sim(verbose=True, render=True)
        grasp_skill.tighten()

    return run_action("grasp()", grasp_seq)